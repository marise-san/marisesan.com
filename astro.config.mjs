// @ts-check
import { defineConfig, envField } from "astro/config";
import { astroFonts } from "./src/design/fonts.ts";
import { defaultLocale, locales } from "./src/i18n/locales.ts";

export default defineConfig({
  site: "https://marisesan.com",
  output: "static",
  fonts: astroFonts(),
  env: {
    schema: {
      // Indexing is opt-in: only the production build sets SITE_INDEX=true.
      SITE_INDEX: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
    },
  },
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
});
