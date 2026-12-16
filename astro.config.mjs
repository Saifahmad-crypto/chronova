import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Update SITE_URL (or set the env var) once the production domain is finalised.
const site = process.env.SITE_URL ?? "https://chronova.example.com";

export default defineConfig({
  site,
  integrations: [
    sitemap({
      // Placeholder tool detail pages are noindex until their tools ship.
      filter: (page) => !/\/tools\/[^/]+\/$/.test(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
