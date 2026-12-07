import { semanticColors } from "./tokens.ts";

/** CSS custom properties for the semantic tokens. */
export function tokensCss(): string {
  const lines = semanticColors().map(
    ({ name, value }) => `  --color-${name}: ${value};`,
  );
  return `:root {\n${lines.join("\n")}\n}\n`;
}
