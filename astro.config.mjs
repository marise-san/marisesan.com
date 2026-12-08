// @ts-check
import { defineConfig } from "astro/config";
import { astroFonts } from "./src/design/fonts.ts";
import { defaultLocale, locales } from "./src/i18n/locales.ts";

export default defineConfig({
  site: "https://marisesan.com",
  output: "static",
  fonts: astroFonts(),
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
});
