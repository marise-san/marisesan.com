// Design tokens: primitives hold raw values, semantics describe usage.
// Only semantic tokens become CSS variables; components never use primitives.

/** Raw color values. Change the palette here. */
export const primitives = {
  color: {
    "neutral-50": "#F6F7F9",
    white: "#FFFFFF",
    "neutral-200": "#D6DAE1",
    "neutral-500": "#7B8291",
    "neutral-700": "#4B5260",
    "neutral-950": "#15171C",
    "cyan-400": "#00E1F0",
    "cyan-800": "#00687A",
    "magenta-400": "#FF2BD1",
    "magenta-800": "#A1127E",
    "yellow-400": "#FFE500",
    "yellow-800": "#7A5C00",
  },
} as const;

export type PrimitiveColor = keyof typeof primitives.color;

/** Minimum contrast ratios (WCAG 2.2). */
export const minimumContrast = {
  text: 4.5,
  largeText: 3,
  ui: 3,
} as const;

export type ContrastLevel = keyof typeof minimumContrast;

/** Surfaces that foreground colors are placed on. */
export const backgrounds = {
  "bg-page": "neutral-50",
  "bg-surface": "white",
  "bg-inverse": "neutral-950",
  "bg-inverse-hover": "magenta-800",
  "bg-selection": "magenta-400",
} as const satisfies Record<string, PrimitiveColor>;

export type Background = keyof typeof backgrounds;

export interface Foreground {
  readonly value: PrimitiveColor;
  readonly level: ContrastLevel;
  readonly on: readonly Background[];
}

/** Colors that carry text or information; each pair is checked in the build. */
export const foregrounds = {
  text: {
    value: "neutral-950",
    level: "text",
    on: ["bg-page", "bg-surface", "bg-selection"],
  },
  "text-inverse": {
    value: "neutral-50",
    level: "text",
    on: ["bg-inverse", "bg-inverse-hover"],
  },
  "text-muted": {
    value: "neutral-700",
    level: "text",
    on: ["bg-page", "bg-surface"],
  },
  "text-software": {
    value: "cyan-800",
    level: "text",
    on: ["bg-page", "bg-surface"],
  },
  "text-ai-software": {
    value: "magenta-800",
    level: "text",
    on: ["bg-page", "bg-surface"],
  },
  "text-ai-products": {
    value: "yellow-800",
    level: "text",
    on: ["bg-page", "bg-surface"],
  },
  "border-control": {
    value: "neutral-500",
    level: "ui",
    on: ["bg-page", "bg-surface"],
  },
  focus: { value: "cyan-800", level: "ui", on: ["bg-page", "bg-surface"] },
} as const satisfies Record<string, Foreground>;

/** Decorative colors: never carry text or information alone. */
export const decoratives = {
  divider: "neutral-200",
  "neon-software": "cyan-400",
  "neon-ai-software": "magenta-400",
  "neon-ai-products": "yellow-400",
} as const satisfies Record<string, PrimitiveColor>;

/** Resolves a primitive name to its hex value. */
export function resolve(name: PrimitiveColor): string {
  return primitives.color[name];
}

/** All semantic colors, by CSS name, with resolved values. */
export function semanticColors(): Array<{ name: string; value: string }> {
  return [
    ...Object.entries(backgrounds).map(([name, primitive]) => ({
      name,
      value: resolve(primitive),
    })),
    ...Object.entries(foregrounds).map(([name, token]) => ({
      name,
      value: resolve(token.value),
    })),
    ...Object.entries(decoratives).map(([name, primitive]) => ({
      name,
      value: resolve(primitive),
    })),
  ];
}

export type FontStyle = "normal" | "italic";

export interface FontFile {
  readonly weight: number;
  readonly style: FontStyle;
}

export interface FontRole {
  /** Family name, as published by Fontsource. */
  readonly family: string;
  /** Default weight; becomes `--font-weight-<role>`. Must be one of the files. */
  readonly weight: number;
  /** Font files to ship; each one is a separate WOFF2 download. */
  readonly files: readonly FontFile[];
  /** Files needed on first paint; they are preloaded. */
  readonly preload: readonly FontFile[];
  /** Fallback stack; the last item must be a generic family. */
  readonly fallbacks: readonly string[];
}

/** Font roles; each becomes the CSS variables `--font-<role>` and `--font-weight-<role>`. */
export const fonts = {
  heading: {
    family: "Chakra Petch",
    weight: 600,
    files: [{ weight: 600, style: "normal" }],
    preload: [{ weight: 600, style: "normal" }],
    fallbacks: ["sans-serif"],
  },
  body: {
    family: "IBM Plex Sans",
    weight: 400,
    files: [
      { weight: 400, style: "normal" },
      { weight: 400, style: "italic" },
      { weight: 600, style: "normal" },
    ],
    preload: [{ weight: 400, style: "normal" }],
    fallbacks: ["sans-serif"],
  },
  code: {
    family: "IBM Plex Mono",
    weight: 400,
    files: [{ weight: 400, style: "normal" }],
    preload: [],
    fallbacks: ["monospace"],
  },
} as const satisfies Record<string, FontRole>;

export type FontRoleName = keyof typeof fonts;

/** Work areas: each pairs a text color with its decorative neon. */
export const areas = {
  software: { text: "text-software", neon: "neon-software" },
  "ai-software": { text: "text-ai-software", neon: "neon-ai-software" },
  "ai-products": { text: "text-ai-products", neon: "neon-ai-products" },
} as const satisfies Record<
  string,
  { text: keyof typeof foregrounds; neon: keyof typeof decoratives }
>;

export type AreaName = keyof typeof areas;

export interface TypeStep {
  readonly role: FontRoleName;
  /** Font size, in rem; a clamp() between rem values may grow with the screen. */
  readonly size: string;
  readonly lineHeight: number;
}

/** Type scale; each step becomes `--text-<step>-size` and `-line-height`. */
export const typeScale = {
  display: {
    role: "heading",
    size: "clamp(2.5rem, 2rem + 6vw, 5rem)",
    lineHeight: 0.95,
  },
  "heading-1": { role: "heading", size: "2.5rem", lineHeight: 1.1 },
  "heading-2": { role: "heading", size: "1.75rem", lineHeight: 1.2 },
  "heading-3": { role: "heading", size: "1.25rem", lineHeight: 1.3 },
  body: { role: "body", size: "1rem", lineHeight: 1.6 },
  small: { role: "body", size: "0.875rem", lineHeight: 1.5 },
  code: { role: "code", size: "0.9375rem", lineHeight: 1.5 },
} as const satisfies Record<string, TypeStep>;

/** Spacing scale on a 4 px grid; each step becomes `--space-<step>`. */
export const spacing = {
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "5": "1.5rem",
  "6": "2rem",
  "7": "3rem",
  "8": "4rem",
} as const satisfies Record<string, string>;

/** Shape; each entry becomes `--<name>`. */
export const shape = {
  "chamfer-sm": "8px",
  "chamfer-md": "16px",
  "chamfer-lg": "24px",
  "border-width": "1px",
  "focus-width": "3px",
  "focus-offset": "2px",
} as const satisfies Record<string, string>;

/** Effects; each entry becomes `--<name>`. */
export const effects = {
  "neon-line-width": "4px",
  /** Set to 0ms when the user prefers reduced motion. */
  "duration-transition": "150ms",
  /** Profile card: time to type the command, then the delay between lines. */
  "duration-typing": "900ms",
  "delay-line": "110ms",
  /** Area bars under the name. */
  "duration-draw": "600ms",
  "delay-draw": "140ms",
  /** Background grid of the hero. */
  "grid-size": "32px",
  "progress-height": "4px",
} as const satisfies Record<string, string>;
