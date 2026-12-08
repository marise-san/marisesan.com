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
