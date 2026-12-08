// Contrast ratio per WCAG 2.2 (relative luminance, sRGB).
import {
  backgrounds,
  foregrounds,
  minimumContrast,
  resolve,
  type Background,
  type ContrastLevel,
} from "./tokens.ts";

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance of a `#RRGGBB` color. */
export function relativeLuminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) {
    throw new Error(`Cor inválida: ${hex}. Use o formato #RRGGBB.`);
  }
  const n = Number.parseInt(hex.slice(1), 16);
  return (
    0.2126 * channel((n >> 16) & 0xff) +
    0.7152 * channel((n >> 8) & 0xff) +
    0.0722 * channel(n & 0xff)
  );
}

/** Contrast ratio between two colors, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Truncates to two decimals, so a ratio is never shown higher than it is. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2);
}

export interface ContrastPair {
  readonly foreground: string;
  readonly background: Background;
  readonly level: ContrastLevel;
  readonly ratio: number;
  readonly minimum: number;
  readonly passes: boolean;
}

/** Every declared foreground/background pair, with its contrast. */
export function contrastPairs(): ContrastPair[] {
  return Object.entries(foregrounds).flatMap(([foreground, token]) =>
    token.on.map((background) => {
      const ratio = contrastRatio(
        resolve(token.value),
        resolve(backgrounds[background]),
      );
      const minimum = minimumContrast[token.level];
      // Compared unrounded: WCAG does not allow rounding up to the minimum.
      return {
        foreground,
        background,
        level: token.level,
        ratio,
        minimum,
        passes: ratio >= minimum,
      };
    }),
  );
}
