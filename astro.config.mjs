// @ts-check
import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

// TODO: replace with the real production URL once we have a domain.
const SITE_URL = process.env.SITE_URL ?? "https://example.netlify.app";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  adapter: netlify(),
  integrations: [react(), sitemap(), icon({ include: { lucide: ["*"] } })],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Use Netlify Image CDN in production; sharp locally.
    // (Astro picks the right service automatically with the adapter.)
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
});
