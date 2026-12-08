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
} as const satisfies Record<string, PrimitiveColor>;

export type Background = keyof typeof backgrounds;

export interface Foreground {
  readonly value: PrimitiveColor;
  readonly level: ContrastLevel;
  readonly on: readonly Background[];
}

/** Colors that carry text or information; each pair is checked in the build. */
export const foregrounds = {
  text: { value: "neutral-950", level: "text", on: ["bg-page", "bg-surface"] },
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
