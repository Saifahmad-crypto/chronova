import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Default brand origin; override with SITE_URL when deploying on a custom domain.
const site = process.env.SITE_URL ?? "https://chronova.tools";

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
