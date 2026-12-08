import { fonts, semanticColors } from "./tokens.ts";

/** Default weight of each font role; fails if no file ships that weight. */
function fontWeightLines(): string[] {
  return Object.entries(fonts).map(([role, token]) => {
    const shipped = token.files.some(
      (file) => file.weight === token.weight && file.style === "normal",
    );
    if (!shipped) {
      throw new Error(
        `Fonte "${role}": o peso ${token.weight} não está entre os arquivos.`,
      );
    }
    return `  --font-weight-${role}: ${token.weight};`;
  });
}

/** CSS custom properties for the semantic tokens. */
export function tokensCss(): string {
  const lines = [
    ...semanticColors().map(
      ({ name, value }) => `  --color-${name}: ${value};`,
    ),
    ...fontWeightLines(),
  ];
  return `:root {\n${lines.join("\n")}\n}\n`;
}
