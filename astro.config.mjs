// @ts-check
import { defineConfig } from "astro/config";
import { astroFonts } from "./src/design/fonts.ts";

export default defineConfig({
  site: "https://marisesan.com",
  output: "static",
  fonts: astroFonts(),
});
