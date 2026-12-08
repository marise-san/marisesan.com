// Builds Astro's font configuration from the font tokens.
import { fontProviders } from "astro/config";
import { fonts, type FontFile, type FontRoleName } from "./tokens.ts";

/** CSS variable that holds a role's font stack. */
export function fontVariable(role: FontRoleName): `--font-${FontRoleName}` {
  return `--font-${role}`;
}

/** Fontsource stylesheet with only the Latin subset of one weight and style. */
function latinStylesheet({ weight, style }: FontFile): string {
  return style === "normal"
    ? `latin-${weight}.css`
    : `latin-${weight}-${style}.css`;
}

/**
 * One Astro font family per file. Astro merges entries that share name,
 * provider and CSS variable, so each role gets exactly the files listed in
 * the tokens, Latin subset only.
 */
export function astroFonts() {
  // Reads the installed Fontsource packages; the build never downloads fonts.
  const provider = fontProviders.npm({ remote: false });
  return Object.entries(fonts).flatMap(([role, token]) =>
    token.files.map((file: FontFile) => ({
      provider,
      name: token.family,
      cssVariable: fontVariable(role as FontRoleName),
      weights: [file.weight] as [number],
      styles: [file.style] as [FontFile["style"]],
      formats: ["woff2"] as ["woff2"],
      fallbacks: [...token.fallbacks],
      display: "swap" as const,
      options: { file: latinStylesheet(file) },
    })),
  );
}
