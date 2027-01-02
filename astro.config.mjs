// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import { siteConfig } from "./src/config";

// https://astro.build/config
export default defineConfig({
  site: siteConfig.url,
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
